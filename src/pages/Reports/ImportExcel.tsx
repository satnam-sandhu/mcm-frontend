import React, { useEffect, useState } from 'react';

export interface PageProps {}

// https://stackblitz.com/edit/react-excel-to-json-parser?file=ExcelReader.js
// https://stackoverflow.com/questions/46909260/reading-excel-file-in-reactjs
// https://github.com/catamphetamine/read-excel-file/issues/71#issuecomment-675140448
// https://github.com/catamphetamine/read-excel-file/issues/71
// https://medium.com/@steveruiz/using-a-javascript-library-without-type-declarations-in-a-typescript-project-3643490015f3

const SheetJSFT = [
	'xlsx',
	// 'xlsb',
	// 'xlsm',
	// 'xls',
	// 'xml',
	// 'csv',
	// 'txt',
	// 'ods',
	// 'fods',
	// 'uos',
	// 'sylk',
	// 'dif',
	// 'dbf',
	// 'prn',
	// 'qpw',
	// '123',
	// 'wb*',
	// 'wq*',
	// 'html',
	// 'htm',
]
	.map(function (x) {
		return '.' + x;
	})
	.join(',');

// const make_cols = (refstr: any) => {
// 	let o = [],
// 		C = XLSX.utils.decode_range(refstr).e.c + 1;
// 	for (var i = 0; i < C; ++i)
// 		o[i] = { name: XLSX.utils.encode_col(i), key: i };
// 	return o;
// };

export const ImportExcel: React.FC<PageProps> = (_props: PageProps) => {
	// const [state, setState] = useState({
	// 	file: {},
	// 	data: [],
	// 	cols: [],
	// });
	const [file, setFile] = useState({});
	// const [data, setData] = useState([]);
	// const [cols, setCols] = useState([]);

	useEffect(() => {
		const input = document.getElementById('input');
		// 	let BR = (<HTMLInputElement>document.getElementById('input')).files[0]));
		// input?.addEventListener('change', () => {
		// 	readXlsxFile(input?.files?.[0]).then((rows: any) => {
		// 		console.log('rows', rows);
		// 		// `rows` is an array of rows
		// 		// each row being an array of cells.
		// 	});
		// });
	}, []);

	function handleChange(e: any) {
		const files = e.target.files;
		if (files && files[0]) {
			setFile(files[0]);
		}
	}

	function handleFile() {
		/* Boilerplate to set up FileReader */
		const reader = new FileReader();
		const rABS = !!reader.readAsBinaryString;

		console.log('reader', reader);
		console.log('rABS', rABS);

		// reader.onload = (e: any) => {
		// 	/* Parse data */
		// 	const bstr = e.target.result;
		// 	const wb = XLSX.read(bstr, {
		// 		type: rABS ? 'binary' : 'array',
		// 		bookVBA: true,
		// 	});
		// 	console.log('wb', wb);
		// 	/* Get first worksheet */
		// 	const wsname = wb.SheetNames[0];
		// 	const ws = wb.Sheets[wsname];
		// 	/* Convert array of arrays */
		// 	const tdata = XLSX.utils.sheet_to_json(ws) ?? [];
		// 	/* Update state */
		// 	console.log('tdata', tdata);
		// 	// setData(tdata);
		// 	// setCols(make_cols(ws['!ref']));
		// };

		// if (rABS) {
		// 	reader.readAsBinaryString(file);
		// } else {
		// 	reader.readAsArrayBuffer(file);
		// }
	}

	return (
		<div>
			<p>one is one</p>

			<div>
				<input
					type="file"
					className="form-control"
					id="file"
					accept={SheetJSFT}
					onChange={handleChange}
				/>

				<input type="submit" value="Process Triggers" onClick={handleFile} />

				<input type="file" id="input" />
			</div>
		</div>
	);
};
