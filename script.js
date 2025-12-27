function inp1() {
	const input1 = document.getElementById("1");
	let in1 = input1.value;
	const input2 = document.getElementById("1_1");
	let in2 = input2.value;
	let ini2 = Number.parseInt(in2)
	const input3 = document.getElementById("1_2");
	let in3 = input3.value;
	let ini3 = Number.parseInt(in3)
	if ( in2 % 2 === 0 || in2 % 47 === 0 || in2 === 1 || in2 === 0){
		alert('Erreur ! a = 1 ou a est un multiple de 47 ou de 2 !')
	} else {
		let res = ""
		for ( lt of in1 ) {
			let pt1 = lt.charCodeAt(0)-32
			let pt2 = (pt1*ini2)+ini3
			let pt3 = pt2%94
			let pt4 = String.fromCharCode(pt3+32)
			res = res + pt4
		}
		document.getElementById('out1').innerHTML = res
	}
}

function inp2(){
	let res = ""
	const input1 = document.getElementById("2");
	let in1 = input1.value;
	const input2 = document.getElementById("2_1");
	let in2 = input2.value;
	let ini2 = Number.parseInt(in2)
	const input3 = document.getElementById("2_2");
	let in3 = input3.value;
	let ini3 = Number.parseInt(in3)
	if ( in2 % 2 === 0 || in2 % 47 === 0 || in2 === 1 ){
		alert('Erreur ! a = 1 ou a est un multiple de 47 ou de 2 !')
	} else {
		let im = 0
		while ((ini2 * im) % 94 != 1 ){
			im++
		}
		for ( lt of in1 ) {
			let pt1 = lt.charCodeAt(0)-32
			let pt2 = pt1 - ini3
			let pt3 = pt2 * im
			let pt4 = pt3 % 94
			let pt5 = pt4 + 32
			let pt6 = String.fromCharCode(pt5)
			res = res + pt6
		}
		document.getElementById('out2').innerHTML = res
	}
}