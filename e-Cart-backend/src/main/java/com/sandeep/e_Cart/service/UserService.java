package com.sandeep.e_Cart.service;

import com.sandeep.e_Cart.io.UserRequest;
import com.sandeep.e_Cart.io.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse createUser(UserRequest request);

    String getUserRole(String email);

    List<UserResponse> readUsers();

    UserResponse updateUser(String id, UserRequest request);

    void deleteUser(String id);
}
