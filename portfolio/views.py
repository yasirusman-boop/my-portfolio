from django.shortcuts import render
from django.http import HttpResponse


from rest_framework.decorators import api_view
from rest_framework.response import Response

def home(request):
    return HttpResponse("Welcome to my portfolio")


@api_view(['GET'])
def profile(request):
    return Response({
        "name": "Yasir Usman",
        "bio": "Python Developer.",
        "skills": ["Django", "React", "Python"]
    })