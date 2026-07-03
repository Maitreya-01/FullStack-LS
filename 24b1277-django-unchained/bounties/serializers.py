from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import Bounty

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True, required=True, validators=[validate_password]
    )

    class Meta:
        model = User
        fields = ('id', 'username', 'password', 'email')
        extra_kwargs = {
            'email': {'required': False},
        }

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError('That name is already claimed in this town.')
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
        )
        return user


class BountySerializer(serializers.ModelSerializer):
    owner = serializers.ReadOnlyField(source='owner.username')

    class Meta:
        model = Bounty
        fields = (
            'id',
            'target_name',
            'reward',
            'status',
            'description',
            'location',
            'danger_level',
            'owner',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('id', 'owner', 'created_at', 'updated_at')

    def validate_reward(self, value):
        if value < 0:
            raise serializers.ValidationError('A bounty cannot pay out in negative dollars, partner.')
        return value

    def validate_status(self, value):
        valid = {choice for choice, _ in Bounty.STATUS_CHOICES}
        if value not in valid:
            raise serializers.ValidationError(
                f'Status must be one of {sorted(valid)}.'
            )
        return value
