export const ENV = {
  PORT:        process.env.PORT        || "4001",
  DB_NAME:     process.env.DB_NAME     || "exam_db",
  DB_USER:     process.env.DB_USER     || "postgres",
  DB_PASSWORD: process.env.DB_PASSWORD || "bobur674",
  DB_HOST:     process.env.DB_HOST     || "localhost",
  DB_PORT:     process.env.DB_PORT     || "5432",
  JWT_SECRET:  process.env.JWT_SECRET  || "mysecretkey123",
};
