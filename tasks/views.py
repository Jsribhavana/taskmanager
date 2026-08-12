from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from .models import Task

def index(request):
    # Retrieve all tasks: pending first, then completed, then sorted by due date
    tasks = Task.objects.all().order_by('is_completed', 'due_date', 'id')
    pending_count = tasks.filter(is_completed=False).count()
    total_count = tasks.count()
    return render(request, 'tasks/index.html', {
        'tasks': tasks,
        'pending_count': pending_count,
        'total_count': total_count
    })

def add_task(request):
    if request.method == 'POST':
        title = request.POST.get('title')
        description = request.POST.get('description')
        due_date = request.POST.get('due_date')
        
        if title and due_date:
            Task.objects.create(
                title=title,
                description=description or '',
                due_date=due_date,
                is_completed=False
            )
    return redirect('index')

def complete_task(request, id):
    task = get_object_or_404(Task, id=id)
    task.is_completed = True
    task.save()
    return JsonResponse({
        'success': True,
        'task_id': task.id,
        'is_completed': task.is_completed
    })

def delete_task(request, id):
    task = get_object_or_404(Task, id=id)
    task.delete()
    
    # If requested via fetch / AJAX, return JSON response
    if request.headers.get('x-requested-with') == 'XMLHttpRequest' or request.GET.get('ajax') == 'true' or request.method == 'POST':
        return JsonResponse({
            'success': True,
            'task_id': id
        })
    return redirect('index')
