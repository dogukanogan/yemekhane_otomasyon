import { getMenus } from './src/services/menu.service';

async function main() {
  const menus = await getMenus();
  console.log(JSON.stringify(menus, null, 2));
}

main().catch(console.error);
