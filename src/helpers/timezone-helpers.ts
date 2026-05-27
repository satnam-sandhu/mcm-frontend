import moment from 'moment';
import 'moment-timezone';

/**
 * Get browser timezone information to send with API requests
 */
export const getBrowserTimezoneInfo = () => {
  const timezone = moment.tz.guess();
  const now = moment();
  
  return {
    timezone: timezone,
    offset: now.format('Z'),
    abbreviation: now.format('z'),
    offsetMinutes: now.utcOffset(),
  };
};

/**
 * Add timezone info to any API payload
 */
export const addTimezoneToPayload = (payload: any) => {
  return {
    ...payload,
    clientTimezone: getBrowserTimezoneInfo(),
  };
}; 