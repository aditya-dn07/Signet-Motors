import InnerPage, { pageMetadata } from "../inner-page";
export const metadata = pageMetadata("blog");
export default function Page() { return <InnerPage kind="blog" />; }
