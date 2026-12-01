from django.shortcuts import render, get_object_or_404, redirect
from django.core.paginator import Paginator
from django.contrib import messages
from django.http import JsonResponse

from .models import Producto
from .forms import ProductoForm

def inicio(request):
    lista = Producto.objects.all()
    paginador = Paginator(lista, 6)
    pagina = paginador.get_page(request.GET.get('page'))
    return render(request, 'catalogo/inicio.html', {'pagina': pagina})

def acerca(request):
    return render(request, 'catalogo/acerca.html')

def detalle(request, pk):
    producto = get_object_or_404(Producto, pk=pk)
    return render(request, 'catalogo/detalle.html', {'producto': producto})

def crear(request):
    if request.method == 'POST':
        form = ProductoForm(request.POST)
        if form.is_valid():
            producto = form.save()
            messages.success(request, 'Producto guardado correctamente.')
            return redirect(producto)
    else:
        form = ProductoForm()
    return render(request, 'catalogo/crear.html', {'form': form})

def api_productos(request):
    q = request.GET.get('q', '').strip()
    datos = list(
        Producto.objects.filter(nombre__icontains=q)
        .values('id', 'nombre', 'precio', 'disponible')
    )
    for dato in datos:
        dato['precio'] = float(dato['precio'])
    return JsonResponse({'resultados': datos})
