import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans", // . css 변수 이름정의
  subsets: ["latin"], // 폰트 전체를 가져오면 요량이 크니까 사용할 문자 범위 제한 ( 영어 위주로 쓰겠다는 뜻)
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const geistMono = Geist_Mono({
  variable : "--font-geist-mono",
  subsets : ["latin"],
})

// ReactNode 타입은 React가 그릴 수 있는 모든 태그를 의미한다.
// readonly 설정을 통해 수정이 불가능하게 설정한다.
interface layoutProps{
  readonly children : React.ReactNode
}
export const metaData: Metadata ={
  title : "Check It!",
  description : "나의 하루를 기록하고 체크하는 서비스"
}

// next.js 13~15에서는 children 자리에 app.tsx를 찾아 next.js 엔진이 입력해준다.
export default function RootLayout({children} : layoutProps) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
