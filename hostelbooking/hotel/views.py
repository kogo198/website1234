from django.shortcuts import render

def hotel(request):
    return render(request, 'hotel/hotel.html')

def login(request):
    return render(request, 'hotel/login.html')

def signup(request):
    return render(request, 'hotel/signup.html')

def about(request):
    return render(request, 'hotel/about.html')

def contact(request):
    return render(request, 'hotel/contact.html')

def hostels(request):
    return render(request, 'hotel/hostels.html')