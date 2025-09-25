import { error } from "console";
import db from "../libs/db/index.ts";
import { permissionsToUsersToPlatforms, permissionTable, platformCategories, platformsTable, roleTable, usersTable, usersToPlatforms } from "./schema.ts";
import { hash } from 'bcrypt'
import type { $Type } from "drizzle-orm";

async function main() {
    const platformCategory = await db.insert(platformCategories).values({
        name: "Hotel",
        description: "This category for hotelsThis category provides reservation management for hotels."
    }).returning()

    if (!platformCategory[0]) throw error('Not created platform category')

    const platform = await db.insert(platformsTable).values({
        categoryId: platformCategory[0].id,
        name: "ABC",
        description: "ABC global group compony."
    }).returning()

    if (!platform[0]) throw error('Not created platform')

    const user = await db.insert(usersTable).values({
        email: "kadirgucenc@gmail.com",
        name: "kadir",
        surname: "Güvenç",
        password: await hash("123456", 10),
        phone: "+90 555 555 55 55"
    }).returning()

    if (!user[0]) throw error('Not created user')


    const permissions = await db.insert(permissionTable).values([
        {
            key: "PLATFORM_EDIT",
            name: "Platform Edit"
        },
        {
            key: "PLATFOTM_DELETE",
            name: "Platform Delete"
        },
        {
            key: "PLATFORM_USER_ADD",
            name: "Platform User Add"
        },
        {
            key: "PLATFORM_USER_EDIT",
            name: "Platform User Edit"
        },
        {
            key: "PLATFORM_USER_DELETE",
            name: "Platform User Delete"
        }
    ]).returning({ id: permissionTable.id })

    const [adminRole, userRole] = await db.insert(roleTable).values([
        {
            name: "ADMIN"
        },
        {
            name: "USER"
        }
    ]).returning()

    const fillPermissionsToUsersToPlatforms = (permissions: {id:string}[]) => {
        const newPermissionToUsersToPlatforms: typeof permissionsToUsersToPlatforms.$inferInsert[] = []
        permissions.forEach(permission => {
            if (!platform[0]) throw error('Not created platform')
            if (!user[0]) throw error('Not created user')
            newPermissionToUsersToPlatforms.push({
                permissionId: permission.id,
                platformId: platform[0].id,
                userId: user[0].id
            })
        })
        return newPermissionToUsersToPlatforms
    }

    await db.insert(permissionsToUsersToPlatforms).values(fillPermissionsToUsersToPlatforms(permissions))


     if (!adminRole) throw error('Not admin role')

    await db.insert(usersToPlatforms).values({
        platformId: platform[0].id,
        userId: user[0].id,
        roleId: adminRole.id
    })
}

main()