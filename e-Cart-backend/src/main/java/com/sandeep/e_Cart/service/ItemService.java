package com.sandeep.e_Cart.service;

import com.sandeep.e_Cart.io.ItemRequest;
import com.sandeep.e_Cart.io.ItemResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface ItemService {

    ItemResponse add(ItemRequest request, MultipartFile file);

    ItemResponse updateItem(String itemId, ItemRequest request);

    List<ItemResponse> fetchItems();

    void deleteItem(String itemId);
}
