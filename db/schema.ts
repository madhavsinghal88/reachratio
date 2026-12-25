import {sqliteTable,text} from 'drizzle-orm/sqlite-core'
export const enquiries=sqliteTable('enquiries',{
 id:text().primaryKey(),created:text().notNull(),name:text().notNull(),email:text().notNull(),brand:text().notNull(),services:text().notNull(),reference:text().notNull(),message:text().notNull()
})
