import {sqliteTable,text,primaryKey} from 'drizzle-orm/sqlite-core'
export const events=sqliteTable('attempts',{owner:text('owner').notNull(),id:text('id').notNull(),body:text('body').notNull()},t=>[primaryKey({columns:[t.owner,t.id]})])
