from django.conf import settings
from django.db import models


class Bounty(models.Model):
    """
    A wanted poster nailed to the board outside the sheriff's office.

    Required fields per the assignment spec: target_name, reward, status.
    Everything else (description, location, danger_level) is flavor.
    """

    STATUS_WANTED = 'wanted'
    STATUS_CAPTURED = 'captured'
    STATUS_CHOICES = [
        (STATUS_WANTED, 'Wanted'),
        (STATUS_CAPTURED, 'Captured'),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='bounties',
    )
    target_name = models.CharField(max_length=255)
    reward = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(
        max_length=10, choices=STATUS_CHOICES, default=STATUS_WANTED
    )

    # Optional flavor fields — not required by the spec, but the brief
    # explicitly invites extra fields like these.
    description = models.TextField(blank=True, default='')
    location = models.CharField(max_length=255, blank=True, default='')
    danger_level = models.PositiveSmallIntegerField(default=1)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.target_name} — {self.status} (${self.reward})'
