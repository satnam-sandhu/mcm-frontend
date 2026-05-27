export function formatphoneNo(phoneNoString: string) {
	var cleaned = ('' + phoneNoString).replace(/\D/g, '');
	var match = cleaned.match(/^(1|91|44)?(\d{3})(\d{3})(\d{4})$/);
	if (match) {
		var intlCode = match[1] ? `+${match[1]} ` : '';
		return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
	}
	return phoneNoString;
}
