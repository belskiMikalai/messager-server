import { dataSource } from "./data-source";

export async function initializeDataSource() {
  try {
    await dataSource.initialize();
  } catch (error) {
    console.log(error);
  }
}
