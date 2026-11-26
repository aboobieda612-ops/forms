import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center p-6">
      <Link href="/template-form">Template Form</Link>
      <Link href="/template-reactivation">Template Reactivation</Link>
    </div>
  );
}
