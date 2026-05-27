import { useState } from 'react';
//import Geosuggest from 'react-geosuggest';

declare global {
	interface Window {
	  google: any;
	}
  }

export function GeoSuggest() {
	const [suggest, 
		//setSuggest
	] = useState<any>(null);

	// function onSuggestSelect(suggest: any) {
	// 	setSuggest(suggest);
	// }
	return (
		<div>
			{/* <Geosuggest onSuggestSelect={onSuggestSelect} /> */}
			{suggest && (
				<div>
					<p>description: {suggest?.description}</p>
					<p>label: {suggest?.label}</p>
					<p>lat: {suggest?.location?.lat}</p>
					<p>lng: {suggest?.location?.lng}</p>
				</div>
			)}
		</div>
	);
}
