import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center p-6">
      <Link href="/template-form">نموذج استمارة</Link>
      <Link href="/reactivation-form">نموذج اعادة تفعيل</Link>
      <Link href="/contact-request">نموذج تعاقد</Link>
    </div>
  );
}
