const SUPABASE_URL = "https://gusbviloxtzkqenjfhub.supabase.co";
const SUPABASE_KEY = "sb_publishable_Il49Rik0bDWBO-ZilnyT_g_RyKsh454";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function registro(email, password) {
    const { error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
    });
    return error
}

async function login(email, password) {
    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password,
    });
    return error
}

async function cerrarSesion() {
    await supabaseClient.auth.signOut();
}

async function verInscripciones() {
    const inscripciones = await supabaseClient.from("Inscripciones").select();
    return inscripciones.data
}

async function inscribir(nombre, correo, telefono, clase) {
    await supabaseClient.from("Inscripciones").insert([
        {
            nombre,
            correo,
            telefono: telefono || null,
            curso_interes: clase,
        },
    ]);
}