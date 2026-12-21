import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import * as components from 'vuetify/components'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app)=>{

    components:{
        components.VPie
    }
    const vuetify = createVuetify({
        theme:{
            defaultTheme:'light'
        }
    })

    app.vueApp.use(vuetify)
})
