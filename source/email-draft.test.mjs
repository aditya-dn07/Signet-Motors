import assert from 'node:assert/strict';
import test from 'node:test';
import {buildEmailDraft,toBase64,validateVehiclePhotos} from '../app/email-draft.ts';

const photo = {size:1024,type:'image/jpeg'};
test('requires four or five supported photos, each no larger than 2MB',()=>{
  for(const count of [0,1,3,6]) assert.ok(validateVehiclePhotos(Array.from({length:count},()=>photo)));
  for(const count of [4,5]) assert.equal(validateVehiclePhotos(Array.from({length:count},()=>photo)),'');
  assert.ok(validateVehiclePhotos([photo,photo,photo,{size:1024,type:'text/html'}]));
  assert.ok(validateVehiclePhotos([photo,photo,photo,{size:2*1024*1024+1,type:'image/png'}]));
  assert.equal(validateVehiclePhotos([photo,photo,photo,{size:2*1024*1024,type:'image/webp'}]),'');
});
test('preserves all attachment bytes and UTF-8 enquiry text in an unsent MIME draft',()=>{
  const body='Name: René\nVehicle: Toyota\nMessage: 車';
  const data=[new Uint8Array([0,1,255]),new Uint8Array([42,9,128]),new Uint8Array([30,20]),new Uint8Array([0,0,0,1])];
  const draft=buildEmailDraft({from:'test@example.com',subject:'Trade-in enquiry',body,attachments:data.map((bytes,index)=>({filename:`photo-${index}.jpg`,contentType:'image/jpeg',base64:toBase64(bytes)})),boundary:'test-boundary'});
  assert.ok(draft.startsWith('X-Unsent: 1\r\nTo: signetnz2011@gmail.com\r\n'));
  assert.equal((draft.match(/Content-Disposition: attachment/g)||[]).length,4);
  const parts=draft.split('--test-boundary');
  const decodedBody=Buffer.from(parts[1].split('\r\n\r\n')[1].trim(),'base64').toString('utf8');
  assert.equal(decodedBody,body);
  data.forEach((bytes,index)=>assert.deepEqual(Buffer.from(parts[index+2].split('\r\n\r\n')[1].trim(),'base64'),Buffer.from(bytes)));
  assert.ok(draft.endsWith('--test-boundary--\r\n'));
});
test('does not allow user text or file names to inject mail headers',()=>{
  const draft=buildEmailDraft({from:'test@example.com\r\nBcc: injected@example.com',subject:'Hello\r\nBcc: injected@example.com',body:'Test',attachments:[{filename:'photo.jpg\r\nBcc: injected@example.com',contentType:'text/html\r\nBcc: injected@example.com',base64:'AA=='}],boundary:'safe-boundary'});
  assert.ok(!draft.includes('\r\nBcc:'));
  assert.ok(draft.includes('Content-Type: application/octet-stream'));
  assert.ok(draft.includes('filename="vehicle-photo-1.bin"'));
});
test('encodes a full-sized photo without exceeding the JavaScript argument limit',()=>{
  const bytes=new Uint8Array(2*1024*1024);bytes[bytes.length-1]=255;
  const result=Buffer.from(toBase64(bytes),'base64');
  assert.equal(result.length,bytes.length);assert.equal(result[result.length-1],255);
});
