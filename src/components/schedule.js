export const PHONE_HREF = 'tel:+40720894803';
export const PHONE_LABEL = '0720 894 803';

export const WEEK = [
	{ day: 1, short: 'Lu', name: 'luni', hours: [8, 14] },
	{ day: 2, short: 'Ma', name: 'marți', hours: null },
	{ day: 3, short: 'Mi', name: 'miercuri', hours: null },
	{ day: 4, short: 'Jo', name: 'joi', hours: [14, 18] },
	{ day: 5, short: 'Vi', name: 'vineri', hours: null },
];

const pad = (hour) => `${String(hour).padStart(2, '0')}:00`;
export const formatHours = ([from, to]) => `${pad(from)}–${pad(to)}`;

function nowInTimisoara(date = new Date()) {
	const parts = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Europe/Bucharest',
		weekday: 'short',
		hour: 'numeric',
		minute: 'numeric',
		hourCycle: 'h23',
	}).formatToParts(date);
	const get = (type) => parts.find((p) => p.type === type)?.value;
	const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
	return { weekday, time: Number(get('hour')) + Number(get('minute')) / 60 };
}

export function practiceStatus(date = new Date()) {
	const { weekday, time } = nowInTimisoara(date);
	const today = WEEK.find((d) => d.day === weekday);

	if (today?.hours && time >= today.hours[0] && time < today.hours[1]) {
		return { open: true, today: weekday, text: `Deschis acum, până la ${pad(today.hours[1])}` };
	}
	if (today?.hours && time < today.hours[0]) {
		return { open: false, today: weekday, text: `Închis acum · deschidem azi la ${pad(today.hours[0])}` };
	}

	for (let offset = 1; offset <= 7; offset++) {
		const next = WEEK.find((d) => d.day === (weekday + offset) % 7 && d.hours);
		if (next) {
			const when = offset === 1 ? 'mâine' : next.name;
			return { open: false, today: weekday, text: `Închis acum · deschidem ${when} la ${pad(next.hours[0])}` };
		}
	}
	return { open: false, today: weekday, text: 'Închis acum' };
}
