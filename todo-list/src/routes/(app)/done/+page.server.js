import {todos} from '#lib/server/database.js';
import { BSON } from 'mongodb';
import {redirect} from '@sveltejs/kit';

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

export const actions = {
	delete: async ({ request, locals }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString();
		await todos.deleteOne({ _id: new BSON.ObjectId(id), userId: locals.user.id });
        redirect(303, '/todos');
	}
};