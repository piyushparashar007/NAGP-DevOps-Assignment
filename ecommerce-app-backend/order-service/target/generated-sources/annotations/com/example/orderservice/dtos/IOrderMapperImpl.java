package com.example.orderservice.dtos;

import com.example.orderservice.models.Order;
import com.example.orderservice.models.OrderProduct;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-05-07T11:35:16+0530",
    comments = "version: 1.5.3.Final, compiler: javac, environment: Java 17.0.14 (Ubuntu)"
)
@Component
public class IOrderMapperImpl implements IOrderMapper {

    @Override
    public Order toEntity(OrderCreateDto orderCreateDto, Long userId) {
        if ( orderCreateDto == null && userId == null ) {
            return null;
        }

        Order.OrderBuilder order = Order.builder();

        if ( orderCreateDto != null ) {
            order.products( orderProductCreateDtoListToOrderProductList( orderCreateDto.products() ) );
        }
        order.userId( userId );

        return order.build();
    }

    @Override
    public OrderDto toDto(Order order) {
        if ( order == null ) {
            return null;
        }

        OrderDto.OrderDtoBuilder orderDto = OrderDto.builder();

        orderDto.id( order.getId() );
        orderDto.userId( order.getUserId() );
        orderDto.products( orderProductListToOrderProductDtoList( order.getProducts() ) );
        orderDto.createdAt( order.getCreatedAt() );
        orderDto.updatedAt( order.getUpdatedAt() );

        return orderDto.build();
    }

    @Override
    public Order partialUpdate(OrderDto orderDto, Order order) {
        if ( orderDto == null ) {
            return order;
        }

        if ( orderDto.id() != null ) {
            order.setId( orderDto.id() );
        }
        if ( orderDto.userId() != null ) {
            order.setUserId( orderDto.userId() );
        }
        if ( order.getProducts() != null ) {
            List<OrderProduct> list = orderProductDtoListToOrderProductList( orderDto.products() );
            if ( list != null ) {
                order.getProducts().clear();
                order.getProducts().addAll( list );
            }
        }
        else {
            List<OrderProduct> list = orderProductDtoListToOrderProductList( orderDto.products() );
            if ( list != null ) {
                order.setProducts( list );
            }
        }
        if ( orderDto.createdAt() != null ) {
            order.setCreatedAt( orderDto.createdAt() );
        }
        if ( orderDto.updatedAt() != null ) {
            order.setUpdatedAt( orderDto.updatedAt() );
        }

        return order;
    }

    @Override
    public Order partialUpdate(OrderCreateDto orderCreateDto, Order order) {
        if ( orderCreateDto == null ) {
            return order;
        }

        if ( order.getProducts() != null ) {
            List<OrderProduct> list = orderProductCreateDtoListToOrderProductList( orderCreateDto.products() );
            if ( list != null ) {
                order.getProducts().clear();
                order.getProducts().addAll( list );
            }
        }
        else {
            List<OrderProduct> list = orderProductCreateDtoListToOrderProductList( orderCreateDto.products() );
            if ( list != null ) {
                order.setProducts( list );
            }
        }

        return order;
    }

    protected OrderProduct orderProductCreateDtoToOrderProduct(OrderProductCreateDto orderProductCreateDto) {
        if ( orderProductCreateDto == null ) {
            return null;
        }

        OrderProduct.OrderProductBuilder orderProduct = OrderProduct.builder();

        orderProduct.productId( orderProductCreateDto.productId() );
        orderProduct.quantity( orderProductCreateDto.quantity() );

        return orderProduct.build();
    }

    protected List<OrderProduct> orderProductCreateDtoListToOrderProductList(List<OrderProductCreateDto> list) {
        if ( list == null ) {
            return null;
        }

        List<OrderProduct> list1 = new ArrayList<OrderProduct>( list.size() );
        for ( OrderProductCreateDto orderProductCreateDto : list ) {
            list1.add( orderProductCreateDtoToOrderProduct( orderProductCreateDto ) );
        }

        return list1;
    }

    protected OrderProductDto orderProductToOrderProductDto(OrderProduct orderProduct) {
        if ( orderProduct == null ) {
            return null;
        }

        OrderProductDto.OrderProductDtoBuilder orderProductDto = OrderProductDto.builder();

        orderProductDto.productId( orderProduct.getProductId() );
        orderProductDto.quantity( orderProduct.getQuantity() );
        orderProductDto.price( orderProduct.getPrice() );

        return orderProductDto.build();
    }

    protected List<OrderProductDto> orderProductListToOrderProductDtoList(List<OrderProduct> list) {
        if ( list == null ) {
            return null;
        }

        List<OrderProductDto> list1 = new ArrayList<OrderProductDto>( list.size() );
        for ( OrderProduct orderProduct : list ) {
            list1.add( orderProductToOrderProductDto( orderProduct ) );
        }

        return list1;
    }

    protected OrderProduct orderProductDtoToOrderProduct(OrderProductDto orderProductDto) {
        if ( orderProductDto == null ) {
            return null;
        }

        OrderProduct.OrderProductBuilder orderProduct = OrderProduct.builder();

        orderProduct.productId( orderProductDto.productId() );
        orderProduct.quantity( orderProductDto.quantity() );
        orderProduct.price( orderProductDto.price() );

        return orderProduct.build();
    }

    protected List<OrderProduct> orderProductDtoListToOrderProductList(List<OrderProductDto> list) {
        if ( list == null ) {
            return null;
        }

        List<OrderProduct> list1 = new ArrayList<OrderProduct>( list.size() );
        for ( OrderProductDto orderProductDto : list ) {
            list1.add( orderProductDtoToOrderProduct( orderProductDto ) );
        }

        return list1;
    }
}
