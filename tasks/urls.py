from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('task/add/', views.add_task, name='add_task'),
    path('task/<int:id>/complete/', views.complete_task, name='complete_task'),
    path('task/<int:id>/delete/', views.delete_task, name='delete_task'),
]
