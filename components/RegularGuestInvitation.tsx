import Image from "next/image"
import Link from "next/link"

export default function RegularGuestInvitation({ guest, info, guestImage }: { guest: { name: string; title?: string }; info: { date: string; time: string; venue: string; address: string; graduateName: string; mapLink: string }; guestImage: string }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <header className="absolute top-0 left-0 right-0 flex justify-between items-center p-6 md:p-8">
        <Link href="/graduation" className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-colors">
          <span className="inline-block">Quay lại</span>
        </Link>
        <div className="relative h-16 w-16">
          <Image src="/images/logotruong.jpg" alt="Logo" fill className="object-contain" />
        </div>
      </header>

      <main className="min-h-screen flex flex-col items-center justify-center container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h1 className="font-greatVibes text-5xl md:text-6xl text-blue-700">Thiệp Mời</h1>
          <p className="mt-2 text-blue-700 text-lg">Kính gửi <span className="font-bold">{guest.name}</span></p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-8 mb-6 md:mb-8">
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-56 md:w-48 md:h-64 rounded-xl overflow-hidden shadow-xl border-2 border-blue-200">
              <Image src="/images/main.jpg" alt={info.graduateName} fill className="object-cover object-center" />
            </div>
            <p className="mt-2 text-blue-700 font-semibold">{info.graduateName}</p>
            <p className="text-gray-600">Người tốt nghiệp</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="relative w-40 h-56 md:w-48 md:h-64 rounded-xl overflow-hidden shadow-xl border-2 border-blue-200 bg-blue-200/40">
              <Image src={guestImage || "/placeholder.svg"} alt={guest.name} fill className="object-cover object-top" />
            </div>
            <p className="mt-2 text-blue-700 font-semibold">{guest.name}</p>
            <p className="text-gray-600">{guest.title || "Bạn thân"}</p>
          </div>
        </div>

        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-blue-200">
          <div className="space-y-3 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-700">Ngày:</span>
              <span>{info.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-700">Thời gian:</span>
              <span>{info.time}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-blue-700 flex-shrink-0">Địa điểm:</span>
              <span>
                {info.venue}, {info.address}
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <Link href={info.mapLink} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-full shadow-md transition-all hover:scale-105">
              Xem bản đồ
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}