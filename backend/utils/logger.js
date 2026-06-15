const formatLog = (level, message, meta) => {
    const ts = new Date().toISOString();
    const detail = meta ? ` ${JSON.stringify(meta)}` : '';
    return `[${ts}] [${level}] ${message}${detail}`;
};

module.exports = {
    info: (message, meta) => console.log(formatLog('INFO', message, meta)),
    warn: (message, meta) => console.warn(formatLog('WARN', message, meta)),
    error: (message, meta) => console.error(formatLog('ERROR', message, meta)),
};
