import Product from "../model/productSchema.js"
import mongoose from 'mongoose'

export const createProduct = async (req, res) => {
   try {
      const product = await Product.create(req.body);
      res.status(201).json({
         message: "product added successfully",
         product: product
      })
   } catch (err) {
      res.status(500).json({
         message: "Internal Server Error",
         error: err
      })
   }
}

export const getProductById = async (req, res) => {
   try {

      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }

      const product = await Product.findById(req.params.id)

      return res.status(200).json({
         success: true,
         message: "Product Received successfully",
         product: product
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

export const updateProduct = async (req, res) => {
   try {
      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: product
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const deleteProduct = async (req, res) => {
   try {
      if (!mongoose.isValidObjectId) {
         return res.status(400).json({
            message: "Invalid Id"
         })
      }
      await Product.findByIdAndDelete(req.params.id, req.body, { new: true });
      res.status(200).json({
         success: true,
         message: "Product deleted successfully",
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const createBulkProduct = async (req, res) => {
   try {
      const products = await Product.insertMany(req.body);
      return res.status(201).json({
         success: true,
         message: "Products created successfully",
         products: products
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

//searching products by name
export const searchProducts = async (req, res) => {
   try {
      const { search } = req.query
      const products = await Product.find({
         name: {
            $regex: search || "",
            $options: "i"
         }
      }); // returns data in form of arrays of object //if no documenet found[]

      if (products.length == 0) {
         return res.status(404).json({
            success: false,
            message: "No products found"
         })
      }

      return res.status(200).json({
         success: true,
         message: "Products received successfully",
         numberOfProducts: products.length,
         products: products

      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


//filtering products by catagory
export const filterProducts = async (req, res) => {
   try {
      const { category } = req.query
      const products = await Product.find({
         category: {
            $regex: category,
            $options: "i"
         }
      })

      res.status(200).json({
         success: true,
         NumberOfProducts: products.length,
         message: "Products received successfully",
         products: products
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}

//filter by price 
export const filterByPrice = async (req, res) => {
   try {
      const { minPrice, maxPrice } = req.query
      console.log(minPrice,maxPrice)

      const filter = {}

      if (minPrice !== undefined) {
         filter.price = {
            ...filter.price,
            $gte: Number(minPrice)
         }
      }

      if (maxPrice !== undefined) {
         filter.price = {
            ...filter.price,
            $lte: Number(maxPrice)
         }
      }

      const filteredProduct=await Product.find(filter)
      
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: filteredProduct
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const updateAllProduct = async (req, res) => {
   try {
       const result = await Product.updateMany(
      { price: { $type: "string" } },
      [{ $set: { price: { $toDouble: "$price" } } }],
      { updatePipeline: true }
    );
      res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: result
      })
   } catch (error) {
      return res.status(500).json({
         success: false,
         message: error.message
      })
   }
}


export const getPaginatedProducts=async(req,res)=>{
   try{
        let{page,limit=10}=req.query;
         
        page=Number(page);
        limit=Number(limit);

        if(page<1||limit<1||limit>100){
         return res.status(400).json({
            success:false,
            message:"Invalid page or limit"
         })
        }

        let skip=(page-1)*limit;

        const products=await Product.find().sort({createdAt:-1}).skip(skip).limit(limit)
        
        return res.status(200).json({
         success:true,
         totalProducts:products.length,
         currentPage:page,
         products:products
        })


   }catch(error){
      return res.status(500).json({
         success:false,
         message:error.message
      })
   }
}


export const getProducts = async (req, res) => {
  try {

    const {
      search,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
      sort = "latest"
    } = req.query;

    // Step 1: Create an empty filter
    const filter = {};

    // Step 2: Search products
    if (search && search.trim()) {

      const keyword = search.trim();

      filter.$or = [
        {
          name: {
            $regex: keyword,
            $options: "i"
          }
        },
        {
          description: {
            $regex: keyword,
            $options: "i"
          }
        }
      ];

    }

    // Step 3: Category filtering
    if (category && category.trim()) {
      filter.category = category.trim();
    }

    // Step 4: Minimum and maximum price
    const priceFilter = {};

    if (minPrice !== undefined) {
      priceFilter.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined) {
      priceFilter.$lte = Number(maxPrice);
    }

    if (Object.keys(priceFilter).length > 0) {
      filter.price = priceFilter;
    }

    // Step 5: Validate pagination
    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(pageLimit) ||
      currentPage < 1 ||
      pageLimit < 1 ||
      pageLimit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values."
      });
    }

    // Step 6: Validate prices
    if (
      (minPrice !== undefined &&
        (minPrice.trim() === "" ||
         !Number.isFinite(Number(minPrice)))) ||
      (maxPrice !== undefined &&
        (maxPrice.trim() === "" ||
         !Number.isFinite(Number(maxPrice))))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid price values."
      });
    }

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      Number(minPrice) > Number(maxPrice)
    ) {
      return res.status(400).json({
        success: false,
        message: "Minimum price cannot exceed maximum price."
      });
    }

    // Step 7: Calculate skip
    const skip = (currentPage - 1) * pageLimit;

    // Step 8: Sorting
    let sortOption = {
      createdAt: -1,
      _id: -1
    };

    if (sort === "priceLowToHigh") {
      sortOption = { price: 1, _id: 1 };
    }

    if (sort === "priceHighToLow") {
      sortOption = { price: -1, _id: -1 };
    }

    // Step 9: Fetch products
    const products = await Product.find(filter)
      // .sort(sortOption)
      // .skip(skip)
      // .limit(pageLimit);

    // Step 10: Count matching products
    const totalProducts = await Product.countDocuments(filter);

    // Step 11: Calculate total pages
    const totalPages = Math.ceil(
      totalProducts / pageLimit
    );

    // Step 12: Send response
    return res.status(200).json({
      success: true,
      currentPage,
      totalPages,
      totalProducts,
      pageSize: pageLimit,
      products
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Error fetching products.",
      error: error.message
    });

  }
};


export const deleteAllData=async(req,res)=>{
   try{
     await Product.deleteMany({})
     res.json({
      message:"Delete all data"
     })
   }catch(error){
      res.status(500).json({
         success:false,
         message:error.message
      })
   }
}


// export const getAllProduct=async(req,res)=>{
//    try{

//    }catch(error){
//       res.status(500).json({
//          success:false,
//          message:error.message
//       })
//    }
// }