import { notFound } from "next/navigation"
import info from "@/data/info.json"
import data from "@/data/khach.json"
import SpecialGuestInvitation from "@/components/SpecialGuestInvitation"
import RegularGuestInvitation from "@/components/RegularGuestInvitation"

function normalizeGuestName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export default async function GuestInvitationPage({
  params,
}: {
  params: Promise<{ guest: string }>
}) {
  const { guest } = await params
  const decodedGuestName = decodeURIComponent(guest)
  const normalizedParam = normalizeGuestName(decodedGuestName)

  const matchedGuest = data.guests.find((g: any) => normalizeGuestName(g.name) === normalizedParam)

  if (!matchedGuest) {
    notFound()
  }

  const defaultMessage = `Mình rất vui được mời bạn đến tham dự buổi lễ tốt nghiệp của mình. Đây là một khoảnh khắc đặc biệt và mình hy vọng có thể chia sẻ niềm vui này cùng bạn!`

  const guestImage = matchedGuest.image || (matchedGuest.gender === "female" ? "/images/women.jpg" : "/images/man.jpg")
  const message = matchedGuest.message || defaultMessage

  if (matchedGuest.special) {
    return (
      <SpecialGuestInvitation guest={matchedGuest} info={info} message={message} guestImage={guestImage} />
    )
  }

  return <RegularGuestInvitation guest={matchedGuest} info={info} guestImage={guestImage} />
}
