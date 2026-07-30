class Api::CategoriesController < ApplicationController
  def index
    categories = Category.order(Arel.sql("CASE WHEN name = 'Other' THEN 1 ELSE 0 END, name ASC"))
    render json: categories
  end

  def create
    category = Category.new(category_params)

    if category.save
      render json: category, status: :created
    else
      render json: { errors: category.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def category_params
    params.require(:category).permit(:name, :emoji)
  end
end
