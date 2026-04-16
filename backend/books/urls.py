from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import BookViewSet, book_summary, recommend_books

router = DefaultRouter()
router.register(r'books', BookViewSet)

urlpatterns = router.urls

urlpatterns += [
    path('books/<int:pk>/summary/', book_summary),
    path('books/<int:pk>/recommend/', recommend_books),
]