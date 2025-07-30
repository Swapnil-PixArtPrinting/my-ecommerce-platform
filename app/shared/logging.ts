export interface LogMessage {
  timestamp: string;
  level: 'error' | 'warn' | 'info' | 'debug';
  message: string;
  context?: string;
  data?: any;
}

export function createLogMessage(
  level: LogMessage['level'],
  message: string,
  context?: string,
  data?: any
): LogMessage {
  return {
    timestamp: new Date().toISOString(),
    level,
    message,
    context,
    data
  };
}

export function formatLogMessage(log: LogMessage): string {
  const { timestamp, level, message, context, data } = log;
  let formattedMessage = `[${timestamp}] ${level.toUpperCase()}: ${message}`;
  
  if (context) {
    formattedMessage += ` (${context})`;
  }
  
  if (data) {
    formattedMessage += `\n${JSON.stringify(data, null, 2)}`;
  }
  
  return formattedMessage;
}
