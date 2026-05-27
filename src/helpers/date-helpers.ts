import moment from 'moment';
import 'moment-timezone';

export function diffinMinutes(dt2: Date, dt1: Date) {
	var diff = (dt2.getTime() - dt1.getTime()) / 1000;
	diff /= 60;
	return Math.abs(Math.round(diff));
}

export function toUTCDate(date: any = moment(), type: string = 'currentTime') {
	try {
		if (date?.isValid()) {
			let timezone = moment.tz.guess();
			if (type === 'start') {
				return moment(date.startOf('day')).tz(timezone).startOf('day').utc().format();
			} else if (type === 'end') {
				return moment(date.startOf('day')).tz(timezone).endOf('day').utc().format();
			}
			return moment(date).tz(timezone).utc().format();
		}
		return date;
	} catch (error) {
		return date;
	}
}

/**
 *
 * disable past dates
 */
export const disablePastDt = (current: any) => {
	return current && current < moment();
};

export const disablePastDtCurrent = (current: any) => {
	return current && current < moment().subtract(1, 'day');
};

export const disableFutureDtCurrent = (current: any) => {
	return current && current > moment().add(-1, 'day');
};

export function combineDateTime(date: any, time: any) {
	const newDate = moment(date, 'YYYY-MM-DD').format('YYYY-MM-DD');
	const newTime = moment(time, 'HH:mm').format('HH:mm');
	return moment(newDate + ' ' + newTime, 'YYYY-MM-DD HH:mm');
}

export function convertToUTCDate(date: any, time: any) {
	const timezone = moment.tz.guess();
	return moment(combineDateTime(date, time)).tz(timezone).utc().format();
}

export function formatDate(date: any) {
	return moment(date).format('MMM DD YYYY');
}

export function formatDateTime(date: any, format='MMM DD YYYY') {
	return moment(date).format(format || 'MMM DD YYYY');
}

export const disabledHours = () => {
	const hours = [];
	const currentHour = moment().hour();

	for (let i = currentHour + 1; i <= 24; i++) {
		hours.push(i);
	}

	return hours;
};

export const disabledMinutes = (selectedHour: any) => {
	const minutes = [];
	const currentMinute = moment().minute();
	if (selectedHour === moment().hour()) {
		for (let i = currentMinute + 1; i <= 60; i++) {
			minutes.push(i);
		}
	}
	return minutes;
};
