from rest_framework import viewsets
from .models import Book
from .serializers import BookSerializer
from openai import OpenAI
from django.conf import settings
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Book


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer



client = OpenAI(api_key=settings.OPENAI_API_KEY)


@api_view(['GET'])
def book_summary(request, pk):
    try:
        book = Book.objects.get(id=pk)

        # simple summary logic
        words = book.description.split()
        summary = " ".join(words[:40]) + "..."

        return Response({"summary": summary})

    except Book.DoesNotExist:
        return Response({"error": "Book not found"})


@api_view(['GET'])
def recommend_books(request, pk):
    try:
        book = Book.objects.get(id=pk)

        # random 3 books (excluding current)
        similar_books = Book.objects.exclude(id=pk)[:3]

        data = [
            {"title": b.title, "author": b.author}
            for b in similar_books
        ]

        return Response({"recommendations": data})

    except Book.DoesNotExist:
        return Response({"error": "Book not found"})