from django.urls import path
from . import views

app_name = 'catalogo'

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('acerca/', views.acerca, name='acerca'),
    path('producto/nuevo/', views.crear, name='crear'),
    path('producto/<int:pk>/', views.detalle, name='detalle'),
    path('api/productos/', views.api_productos, name='api_productos'),
]
