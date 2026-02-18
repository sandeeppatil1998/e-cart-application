package com.sandeep.e_Cart.service;

import com.sandeep.e_Cart.io.CategoryRequest;
import com.sandeep.e_Cart.io.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface CategoryService {

    CategoryResponse add(CategoryRequest request, MultipartFile file) throws IOException;

    List<CategoryResponse> read();

    void delete (String CategoryId);

}
