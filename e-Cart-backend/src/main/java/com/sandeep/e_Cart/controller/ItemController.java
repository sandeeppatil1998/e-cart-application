package com.sandeep.e_Cart.controller;


import com.fasterxml.jackson.core.JsonProcessingException;
import com.sandeep.e_Cart.io.ItemRequest;
import com.sandeep.e_Cart.io.ItemResponse;
import com.sandeep.e_Cart.repository.CategoryRepository;
import com.sandeep.e_Cart.service.FileUploadService;
import com.sandeep.e_Cart.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;


    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/admin/items")
    public ItemResponse addItem(@RequestPart("item") String itemString,
                                @RequestPart("file") MultipartFile file)  {
        ObjectMapper objectMapper = new ObjectMapper();
        ItemRequest itemRequest= null;
        try{
            itemRequest = objectMapper.readValue(itemString, ItemRequest.class);
            return itemService.add(itemRequest, file);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Error occured while processing the JSON");
        }
    }

    @ResponseStatus(HttpStatus.OK)
    @PutMapping("/admin/items/{itemId}")
    public ItemResponse updateItem(@PathVariable String itemId,
                                   @RequestBody ItemRequest request,
                                   @RequestPart(value = "file", required = false) MultipartFile file){
        try {
            return itemService.updateItem(itemId, request);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Error updating the item"+ e.getMessage());
        }
    }

    @GetMapping("/items")
    public List<ItemResponse> readItems(){
        return itemService.fetchItems();
    }


    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/admin/items/{itemId}")
    public void removeItem(@PathVariable String itemId){
        try{
            itemService.deleteItem(itemId);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found");
        }
    }

}
