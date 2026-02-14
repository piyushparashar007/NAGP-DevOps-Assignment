package com.example.inventoryservice.dtos;

import com.example.inventoryservice.models.Product;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-05-07T11:34:11+0530",
    comments = "version: 1.5.3.Final, compiler: javac, environment: Java 17.0.14 (Ubuntu)"
)
@Component
public class IProductMapperImpl implements IProductMapper {

    @Override
    public Product toProduct(ProductCreateDto productCreateDto) {
        if ( productCreateDto == null ) {
            return null;
        }

        Product.ProductBuilder product = Product.builder();

        product.name( productCreateDto.name() );
        product.price( productCreateDto.price() );
        product.quantity( productCreateDto.quantity() );
        product.description( productCreateDto.description() );

        return product.build();
    }

    @Override
    public ProductDto toDto(Product product) {
        if ( product == null ) {
            return null;
        }

        ProductDto.ProductDtoBuilder productDto = ProductDto.builder();

        productDto.id( product.getId() );
        productDto.name( product.getName() );
        productDto.price( product.getPrice() );
        productDto.quantity( product.getQuantity() );
        productDto.description( product.getDescription() );

        return productDto.build();
    }

    @Override
    public List<ProductDto> toDto(List<Product> products) {
        if ( products == null ) {
            return null;
        }

        List<ProductDto> list = new ArrayList<ProductDto>( products.size() );
        for ( Product product : products ) {
            list.add( toDto( product ) );
        }

        return list;
    }

    @Override
    public void partialUpdate(ProductCreateDto productCreateDto, Product product) {
        if ( productCreateDto == null ) {
            return;
        }

        product.setName( productCreateDto.name() );
        product.setPrice( productCreateDto.price() );
        product.setQuantity( productCreateDto.quantity() );
        product.setDescription( productCreateDto.description() );
    }

    @Override
    public Product toEntity(ProductStockQuantityDto productStockQuantityDto) {
        if ( productStockQuantityDto == null ) {
            return null;
        }

        Product.ProductBuilder product = Product.builder();

        product.quantity( productStockQuantityDto.quantity() );

        return product.build();
    }

    @Override
    public ProductStockQuantityDto toDto1(Product product) {
        if ( product == null ) {
            return null;
        }

        ProductStockQuantityDto.ProductStockQuantityDtoBuilder productStockQuantityDto = ProductStockQuantityDto.builder();

        productStockQuantityDto.quantity( product.getQuantity() );

        return productStockQuantityDto.build();
    }

    @Override
    public Product partialUpdate(ProductStockQuantityDto productStockQuantityDto, Product product) {
        if ( productStockQuantityDto == null ) {
            return product;
        }

        product.setQuantity( productStockQuantityDto.quantity() );

        return product;
    }
}
