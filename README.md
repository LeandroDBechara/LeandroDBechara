# Hi, I'm Leandro 👋

**Information Systems Engineer · Data Engineering · Data Analysis · JavaScript/TypeScript Development**

I build data pipelines and dashboards with Databricks, Python, SQL and Power BI, and web and mobile applications with TypeScript, NestJS and React. I'm based in Tucumán, Argentina (UTC-3), and I'm open to new opportunities.

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://leandro-d-bechara.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logoColor=white)](https://www.linkedin.com/in/leandrodavidbechara)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:leodbechara@gmail.com)

## Featured projects

### Data

**[Argentine Financial System Monitor](https://github.com/LeandroDBechara/monitor-financiero-BCRA)**: an end-to-end pipeline that takes data from the Central Bank of Argentina's public APIs to a Power BI dashboard. It uses a medallion architecture on Databricks, loads incrementally, checks data quality before publishing, and runs every day.
`Databricks` `PySpark` `SQL` `Delta Lake` `Power BI`

### Web, mobile and games

**Verdeando**: a recycling ecosystem where users trade recyclable waste for points and rewards. One API serves both the mobile app and the game.

| Repository | What it is | Stack |
|---|---|---|
| [VerdeandoBack](https://github.com/LeandroDBechara/VerdeandoBack) | REST API with JWT auth, roles, QR-confirmed exchanges and statistics | NestJS, TypeScript, Prisma, PostgreSQL |
| [VerdeandoApp](https://github.com/LeandroDBechara/VerdeandoApp) | Mobile app with a map of recycling points, exchanges, rewards and rankings | React Native, Expo, TypeScript |
| [VerdeandoTheGame](https://github.com/LeandroDBechara/VerdeandoTheGame) | Educational idle game with cloud saves | Unity, C# |

**[DGT Web](https://github.com/LeandroDBechara/DGT_Web)**: a website for Tucumán's transport authority, with bus route maps and a traffic-fine lookup.
`React` `JavaScript` `Vite`

## Skills

| Area | Tools |
|---|---|
| **Data** | Python, SQL, Databricks, Apache Spark, medallion architecture, Power BI, Tableau |
| **Backend** | TypeScript, NestJS, Prisma, PostgreSQL, MySQL, REST APIs |
| **Frontend and mobile** | React, React Native, Next.js, JavaScript, HTML, CSS |
| **Cloud and tools** | AWS, Git, GitHub, Docker, Postman, Jira |

## Education

**Information Systems Engineering**, National Technological University (UTN), Tucumán, Argentina

---

<details>
<summary><b>About the code in this repository</b></summary>

<br>

Besides this profile, the repository holds the source of [my portfolio site](https://leandro-d-bechara.vercel.app), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and next-intl.

- **Bilingual:** English and Spanish, with translations in `messages/`.
- **Content as data:** each project is a JSON file in `content/projects/`, imported in `lib/projects.ts`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

</details>
