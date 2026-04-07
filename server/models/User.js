import supabase from '../configs/db.js';

const User = {
    async create(userData) {
        const { data, error } = await supabase
            .from('users')
            .insert([userData])
            .select();
        if (error) throw error;
        return data[0];
    },

    async findById(id) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();
        if (error) throw error;
        return data;
    },

    async findByEmail(email) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();
        if (error) throw error;
        return data;
    },

    async findAll() {
        const { data, error } = await supabase
            .from('users')
            .select('*');
        if (error) throw error;
        return data;
    },

    async updateById(id, updateData) {
        const { data, error } = await supabase
            .from('users')
            .update(updateData)
            .eq('id', id)
            .select();
        if (error) throw error;
        return data[0];
    },

    async deleteById(id) {
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);
        if (error) throw error;
        return true;
    }
};

export default User;
