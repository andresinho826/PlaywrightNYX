// tests/api/products.spec.ts

import { test, expect } from '@playwright/test';

test.describe('API Tests for Products', () => {

  test('Consulta todos los productos que pertenezcan a la categoría de “electronics”.', async ({ request }) => {
    // 1. Define el endpoint para la categoría "electronics".
    const endpoint = '/products/category/electronics';

    // 2. Realiza la solicitud GET a la API.
    const response = await request.get(endpoint);

    // 3. Valida el estado de la respuesta.
    // Se espera un código de estado 200 (OK) para una solicitud exitosa.
    expect(response.status()).toBe(200);

    // 4. Parsea la respuesta como JSON.
    const products = await response.json();

    // 5. Realiza las validaciones funcionales.
    // a. Verifica que la respuesta es un array y no está vacío.
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);

    // b. Itera sobre cada producto para validar que su categoría sea "electronics".
    for (const product of products) {
      expect(product.category).toBe('electronics');
    }
    
    // c. Opcionalmente, puedes validar la estructura de los objetos.
    // Por ejemplo, que cada producto tenga un 'id', 'title', etc.
    //expect(products[0]).toHaveProperty('id');
    //expect(products[0]).toHaveProperty('title');
    //expect(products[0]).toHaveProperty('price');
    expect(products[0]).toMatchObject({
      id: expect.any(Number),
      title: expect.any(String),
      price: expect.any(Number),
      });
  });

   test('Consultar los datos de un producto en específico (Puede ser cualquiera).', async ({ request }) => {
    // ID del producto que queremos consultar
    const productId = 1;
    const endpoint = `/products/${productId}`;

    // Realiza la solicitud GET
    const response = await request.get(endpoint);

    // Valida que la solicitud fue exitosa
    expect(response.status()).toBe(200);

    // Parsea la respuesta
    const product = await response.json();

    // Valida la estructura y contenido del producto
    expect(product).toMatchObject({
      id: productId,
      title: expect.any(String),
      price: expect.any(Number),
      description: expect.any(String),
    });
  });

   test('Crear un producto (con cualquier detalle).', async ({ request }) => {
    // 1. Define el endpoint y el cuerpo de la solicitud para el nuevo producto.
    const endpoint = '/products';
    const newProductData = {
      title: 'Playwright Test',
      price: 109.99,
      description: 'A designed for efficient and reliable testing.',
      image: 'https://i.pravatar.cc',
      category: 'accessories'
    };

    // 2. Realiza la solicitud POST.
    const response = await request.post(endpoint, {
      data: newProductData,
    });

    // 3. Valida el estado de la respuesta (la API devuelve 201).
    expect(response.status()).toBe(201);

    // 4. Parsea la respuesta para obtener los datos del producto creado.
    const createdProduct = await response.json();

    // 5. Validación de estructura
    expect(createdProduct).toHaveProperty('id');
    expect(createdProduct).toHaveProperty('title');
    expect(createdProduct).toHaveProperty('price');
    expect(createdProduct).toHaveProperty('description');
    expect(createdProduct).toHaveProperty('category');
    expect(createdProduct).toHaveProperty('image');

    // 6. Validación de tipos de datos
    expect(typeof createdProduct.price).toBe('number');
    expect(createdProduct.id).toBeGreaterThan(0);

    // 7. Validación de valores esperados
    expect(createdProduct.title).toBe(newProductData.title);
    expect(createdProduct.price).toBe(newProductData.price);
    expect(createdProduct.description).toBe(newProductData.description);
    expect(createdProduct.category).toBe(newProductData.category);
    expect(createdProduct.image).toBe(newProductData.image);

  });
  

  test('Actualiza la imagen del producto que creaste.', async ({ request }) => {
    // 1. Define el ID del producto a actualizar.
    const productIdToUpdate = 1;
    const endpoint = `/products/${productIdToUpdate}`;

    // 2. Define los datos a actualizar.
    const updatedImageData = {
      image: 'https://picsum.photos/id/237/200/300', // Nueva URL de imagen
    };

    // 3. Realiza la solicitud PUT.
    const response = await request.put(endpoint, {
      data: updatedImageData,
    });

    // 4. Valida el estado de la respuesta.
    expect(response.status()).toBe(200);

    // 5. Parsea la respuesta.
    const updatedProduct = await response.json();

    // 6. Validaciones funcionales
    // a. El producto debe mantener su mismo ID.
    expect(updatedProduct).toHaveProperty('id', productIdToUpdate);

    // b. La imagen debe haberse actualizado correctamente.
    expect(updatedProduct.image).toBe(updatedImageData.image);

  });


});