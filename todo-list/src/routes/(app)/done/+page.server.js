import {todos} from '#lib/server/database.js';

export async function load({locals}) {
    const results = await todos
        .find({userId: locals.user.id, done: true})
        .sort({createdAt: -1})
        .toArray();
    return {
        todos: results.map((todo) => ({
            id: todo._id.toString(),
            text: todo.text
        }))
    };
}