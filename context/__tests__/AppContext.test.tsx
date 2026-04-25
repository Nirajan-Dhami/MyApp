import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { AppProvider, useApp } from '../AppContext';
import { mockProducts } from '../../data/mockProducts';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AppProvider>{children}</AppProvider>
);

describe('AppContext - cart', () => {
  it('starts with empty cart', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(result.current.cart).toHaveLength(0);
  });

  it('addToCart adds item with quantity 1', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => {
      result.current.addToCart(mockProducts[0]);
    });
    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].product.id).toBe(mockProducts[0].id);
    expect(result.current.cart[0].quantity).toBe(1);
  });

  it('addToCart increments quantity for duplicate item', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[0]);
    });
    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(2);
  });

  it('removeFromCart removes item', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => { result.current.addToCart(mockProducts[0]); });
    act(() => { result.current.removeFromCart(mockProducts[0].id); });
    expect(result.current.cart).toHaveLength(0);
  });

  it('updateCartQty updates quantity', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => { result.current.addToCart(mockProducts[0]); });
    act(() => { result.current.updateCartQty(mockProducts[0].id, 5); });
    expect(result.current.cart[0].quantity).toBe(5);
  });

  it('updateCartQty with 0 removes item', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => { result.current.addToCart(mockProducts[0]); });
    act(() => { result.current.updateCartQty(mockProducts[0].id, 0); });
    expect(result.current.cart).toHaveLength(0);
  });
});

describe('AppContext - listings', () => {
  it('starts with all mock products in listings', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(result.current.listings).toHaveLength(mockProducts.length);
  });

  it('addListing adds to listings and myListings', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => {
      result.current.addListing({
        title: 'Test Item',
        description: 'A test',
        price: 9.99,
        category: 'Books',
        imageUrl: 'https://picsum.photos/200',
      });
    });
    expect(result.current.listings).toHaveLength(mockProducts.length + 1);
    expect(result.current.myListings).toHaveLength(1);
    expect(result.current.myListings[0].title).toBe('Test Item');
  });

  it('removeListing removes from listings and myListings', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => {
      result.current.addListing({
        title: 'To Remove',
        description: 'desc',
        price: 5,
        category: 'Books',
        imageUrl: 'https://picsum.photos/200',
      });
    });
    const addedId = result.current.myListings[0].id;
    act(() => { result.current.removeListing(addedId); });
    expect(result.current.myListings).toHaveLength(0);
    expect(result.current.listings.find(p => p.id === addedId)).toBeUndefined();
  });

  it('removeListing also removes item from cart', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    act(() => { result.current.addToCart(mockProducts[0]); });
    act(() => { result.current.removeListing(mockProducts[0].id); });
    expect(result.current.cart).toHaveLength(0);
  });
});
