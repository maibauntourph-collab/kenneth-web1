import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      username: 'admin',
      email: 'ceo@mybaun.com',
      password: hashedPassword,
      name: '박광섭',
      role: 'admin',
    },
  });

  // Create profile
  await prisma.profile.create({
    data: {
      userId: admin.id,
      title: 'MyBAUN CEO',
      summary: '해운업계 20년+ 경험의 전문가로서, 크루즈 산업과 해상 물류 분야에서 혁신적인 비즈니스 솔루션을 제공합니다.',
      location: '서울특별시 강남구',
      contactEmail: 'ceo@mybaun.com',
      phone: '+82-10-1234-5678',
      linkedin: 'https://linkedin.com/in/park-kwangseop',
      resumeUrl: '/resume.pdf',
    },
  });

  // Create sample portfolios
  const portfolios = [
    {
      title: '아시아 크루즈 연합 구축',
      description: '아시아 주요 크루즈 회사들과의 전략적 파트너십을 통해 통합 예약 시스템과 공동 마케팅 플랫폼을 구축했습니다.',
      year: 2023,
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216',
      technologies: JSON.stringify(['크루즈', '파트너십', '플랫폼']),
      isPublished: true,
    },
    {
      title: '스마트 물류 시스템',
      description: 'AI 기반 해상 물류 최적화 시스템을 개발하여 운송비를 30% 절감하고 배송 시간을 단축했습니다.',
      year: 2022,
      imageUrl: 'https://images.unsplash.com/photo-1586953293164-c8799c7cf6c8',
      technologies: JSON.stringify(['AI', '물류', '최적화']),
      isPublished: true,
    },
    {
      title: '그린 쉬핑 이니셔티브',
      description: '친환경 연료 전환과 탄소 배출 감소를 위한 업계 최초의 종합 환경 관리 프로그램을 도입했습니다.',
      year: 2021,
      imageUrl: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9',
      technologies: JSON.stringify(['친환경', '탄소중립', '혁신']),
      isPublished: true,
    },
    {
      title: '디지털 트랜스포메이션',
      description: '해운업계 전반의 디지털화를 선도하며 클라우드 기반 통합 관리 시스템을 구축했습니다.',
      year: 2020,
      imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72',
      technologies: JSON.stringify(['디지털화', '클라우드', '통합시스템']),
      isPublished: true,
    },
  ];

  for (const portfolio of portfolios) {
    await prisma.portfolio.create({
      data: portfolio,
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
