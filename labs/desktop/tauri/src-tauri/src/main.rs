fn main() {
    tauri::Builder::default().run(tauri::generate_context!()).expect("JS-OM native runtime");
}
