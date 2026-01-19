class kalkulator{
    constructor(a , b){
        this.a = parseFloat(document.getElementById(a).value);
        this.b = parseFloat(document.getElementById(b).value);
    }
    tambah(){
        return this.a + this.b
    }
    kurang(){
        return this.a - this.b
    }
    kali(){
        return this.a * this.b
    }
    bagi(){
        if (this.b == 0){
            return "harap masukkan angka!!!"
        }
        else{
            this.a / this.b
        }

    }
}
function calculator(operation){
    let cal = new kalkulator('inputA', 'inputB');
    let hasil;
    if (operation === 'tambah'){
         hasil = cal.tambah()
    }
    else if (operation == 'kurang'){
        hasil= cal.kurang()
    }
    else if (operation == 'kali'){
        hasil = cal.kali()
    }
    else if (operation == 'bagi'){
        hasil = cal.bagi()
    }
    document.getElementById('hasil').innerText = `Hasil: ${hasil}`;
}

