export function crearIDValido(texto) {
   if(texto === undefined){return;}
   
    let id = texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '')
        .replace(/\s+/g, '');
    
    // Asegurar que empiece con letra
    if (!/^[a-z]/.test(id)) {
        id = 'id-' + id;
    }
    
    return id;
}