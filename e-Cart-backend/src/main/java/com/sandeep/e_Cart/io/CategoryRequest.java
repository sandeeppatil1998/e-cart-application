package com.sandeep.e_Cart.io;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@NoArgsConstructor
//@AllArgsConstructor
public class CategoryRequest {

    private String name;
    private String description;
    private String bgColor;

    @JsonCreator
    public CategoryRequest(@JsonProperty("name") String name,
                           @JsonProperty("description") String description,
                           @JsonProperty("bgColor") String bgColor) {
        this.name = name;
        this.description = description;
        this.bgColor = bgColor;
    }

}
