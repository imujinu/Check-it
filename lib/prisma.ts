import { PrismaClient } from "@prisma/client";

// 전역 변수로 Prisma 인스턴스를 선언합니다 (개발 모드에서 중복 생성을 방지하기 위함)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// 이미 만들어진 인스턴스가 있으면 그걸 쓰고, 없으면 새로 만듭니다.
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // DB에 어떤 요청이 가는지 콘솔에서 볼 수 있게 설정
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;