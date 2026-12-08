export function createRequireAuth(supabase, createUserSupabase) {
  return async function requireAuth(req, res, next) {
    const match = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || "");

    if (!match) {
      return res.status(401).json({ message: "Please sign in first." });
    }

    const { data, error } = await supabase.auth.getUser(match[1]);

    if (error || !data.user) {
      return res.status(401).json({ message: "Your session is invalid. Please sign in again." });
    }

    req.user = data.user;
    req.accessToken = match[1];
    req.supabase = createUserSupabase(match[1]);
    return next();
  };
}
