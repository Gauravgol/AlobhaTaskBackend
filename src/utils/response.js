export const success = (res, data = null, message = "OK", code = 200) =>
  res.status(code).json({ success: true, message, data });

export const fail = (res, message = "Error", code = 400) =>
  res.status(code).json({ success: false, message });
