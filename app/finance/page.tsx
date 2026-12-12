import InnerPage, { pageMetadata } from "../inner-page";
export const metadata = pageMetadata("finance");
export default function Page() { return <InnerPage kind="finance" />; }
