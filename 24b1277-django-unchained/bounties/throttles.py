from rest_framework.throttling import SimpleRateThrottle


class AuthRateThrottle(SimpleRateThrottle):
    """
    Stricter throttle scoped to register/login/refresh. Outlaws love
    hammering the sheriff's front door with guessed passwords — this
    slows that down to a crawl, keyed by IP since the caller isn't
    authenticated yet.

    Rate is configured via REST_FRAMEWORK.DEFAULT_THROTTLE_RATES['auth']
    in settings.py (currently 10/min).
    """

    scope = 'auth'

    def get_cache_key(self, request, view):
        ident = self.get_ident(request)
        return self.cache_format % {
            'scope': self.scope,
            'ident': ident,
        }
