<?php
namespace app\models;

use yii\db\ActiveRecord;
use yii\web\IdentityInterface;

class Student extends ActiveRecord
{
    public static function tableName()
    {
        return 'students';
    }

    public function rules()
    {
        return [
            [['name', 'email', 'course', 'age'], 'required'],
            [['age'], 'integer', 'min' => 16, 'max' => 100],
            [['name', 'course'], 'string', 'max' => 100],
            [['email'], 'email'],
            [['email'], 'unique'],
            [['created_at', 'updated_at'], 'safe'],
        ];
    }

    public function attributeLabels()
    {
        return [
            'id' => 'ID',
            'name' => 'Name',
            'email' => 'Email',
            'course' => 'Course',
            'age' => 'Age',
            'created_at' => 'Created At',
            'updated_at' => 'Updated At',
        ];
    }
}
