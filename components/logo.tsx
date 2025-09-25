import Image from "next/image"

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/images/company-logo.png" alt="AI FindTalent" width={40} height={40} className={className} />
}
