<template>
    <v-container style="max-width: 560px !important;">
        <PageHeader title="เปลี่ยนรหัสผ่านครั้งแรก" subtitle="เปลี่ยนรหัสผ่านครั้งแรกเพื่อความปลอดภัย" icon="mdi-lock-reset" color="#7d0c14"></PageHeader>

        <v-form @submit.prevent="saveMember">
            <v-card class="pa-6" rounded="xl " elevation="5">
                <v-text-field label="รหัสผ่านเดิม" v-model="form.password" :error-messages="error.password" rounded="lg" variant="outlined" prepend-inner-icon="mdi-lock-outline" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                <v-text-field label="รหัสผ่านใหม่ (ยาวอย่างน้อย 6 ตัวอักษร)" v-model="form.password" :error-messages="error.password" rounded="lg" variant="outlined" prepend-inner-icon="mdi-lock" :append-inner-icon="show2 ? 'mdi-eye':'mdi-eye-off'" :type="show2 ? 'text':'password'" @click:append-inner="show2 = !show2"></v-text-field>
                <v-text-field label="ยืนยันรหัสผ่าน" v-model="form.password" :error-messages="error.password" rounded="lg" variant="outlined" prepend-inner-icon="mdi-lock-check" :append-inner-icon="show3 ? 'mdi-eye':'mdi-eye-off'" :type="show3 ? 'text':'password'" @click:append-inner="show3 = !show3"></v-text-field>
            </v-card>
        </v-form>

    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { api } from '~/API/base';

definePageMeta({layout:false})

const form = ref({
    oldPw:'',
    newPw:''
})

const show = ref(false)
const show2 = ref(false)
const show3 = ref(false)
const comfirm = ref('')
const error = ref<Record<string,string>>({})

function validate(){
    error.value = {}

    // if()
}
</script>

<style scoped>

</style>